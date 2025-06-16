import React from 'react';
import s from './logo.module.sass';
interface LogoProps {
  src?: string;
  text: string;
}

export function Logo(props: LogoProps) {
  const { src, text } = props;
  const isValidSource = typeof src === 'string' && src.trim() !== '';

  return <div className={s.logo}>{isValidSource ? <img src={src}></img> : <div>{text}</div>}</div>;
}
