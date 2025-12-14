import React, { useState, useRef, useEffect, useCallback } from 'react';
import styles from './RangeSlider.module.sass';

export interface RangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  externalValue?: number;
  onChange?: (value: number) => void;
}

export function RangeSlider(props: RangeSliderProps) {
  const { min, max, step, externalValue, onChange } = props;
  const [internalValue, setInternalValue] = useState(externalValue || min);
  const [isDragging, setIsDragging] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);
  const [trackLeft, setTrackLeft] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  const value = externalValue !== undefined ? externalValue : internalValue;
  const percentage = ((value - min) / (max - min)) * 100;

  // ResizeObserver для отслеживания размеров трека
  useEffect(() => {
    if (!trackRef.current) return;

    const updateTrackDimensions = () => {
      if (trackRef.current) {
        const rect = trackRef.current.getBoundingClientRect();
        setTrackWidth(rect.width);
        setTrackLeft(rect.left);
      }
    };

    resizeObserverRef.current = new ResizeObserver(updateTrackDimensions);
    resizeObserverRef.current.observe(trackRef.current);

    updateTrackDimensions();

    return () => {
      if (resizeObserverRef.current && trackRef.current) {
        resizeObserverRef.current.unobserve(trackRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (thumbRef.current) {
      thumbRef.current.style.left = `calc(${percentage}% - 8px)`;
    }
  }, [percentage, trackWidth]);

  const calculateValueFromPosition = useCallback(
    (clientX: number) => {
      if (trackWidth === 0) return min;

      const position = clientX - trackLeft;
      const clampedPosition = Math.max(0, Math.min(position, trackWidth));
      const percentage = (clampedPosition / trackWidth) * 100;
      const rawValue = min + (percentage / 100) * (max - min);
      const steppedValue = Math.round(rawValue / step) * step;

      return Math.max(min, Math.min(max, steppedValue));
    },
    [min, max, step, trackLeft, trackWidth]
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);

    const newValue = calculateValueFromPosition(e.clientX);
    updateValue(newValue);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);

    if (e.touches[0]) {
      const newValue = calculateValueFromPosition(e.touches[0].clientX);
      updateValue(newValue);
    }
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;

      const newValue = calculateValueFromPosition(e.clientX);
      updateValue(newValue);
    },
    [isDragging, calculateValueFromPosition]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging || !e.touches[0]) return;

      const newValue = calculateValueFromPosition(e.touches[0].clientX);
      updateValue(newValue);
    },
    [isDragging, calculateValueFromPosition]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const updateValue = (newValue: number) => {
    if (externalValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, handleMouseUp]);

  const handleTrackClick = (e: React.MouseEvent) => {
    const newValue = calculateValueFromPosition(e.clientX);
    updateValue(newValue);
  };

  const handleTrackTouch = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      const newValue = calculateValueFromPosition(e.touches[0].clientX);
      updateValue(newValue);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.slider}>
        <div
          ref={trackRef}
          className={styles.track}
          onClick={handleTrackClick}
          onTouchStart={handleTrackTouch}
          role="slider"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          tabIndex={0}
        >
          <div className={styles.trackFill} style={{ width: `${percentage}%` }} />

          <div
            ref={thumbRef}
            className={`${styles.thumb} ${isDragging ? styles.thumbActive : ''}`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          />
        </div>
      </div>

      <div className={styles.valueDisplay}>
        <span className={styles.minLabel}>{min}</span>
        <span className={styles.currentValue}>{value}</span>
        <span className={styles.maxLabel}>{max}</span>
      </div>

      <div className={styles.ticks}>
        {Array.from({ length: Math.min(11, Math.floor((max - min) / step) + 1) }).map((_, index) => {
          const tickValue = min + (max - min) * (index / Math.min(10, Math.floor((max - min) / step)));
          return (
            <div key={index} className={styles.tick} style={{ left: `${((tickValue - min) / (max - min)) * 100}%` }}>
              <span className={styles.tickLabel}>{tickValue}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RangeSlider;
