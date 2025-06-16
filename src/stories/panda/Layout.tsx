import React from 'react';
import { Header } from './Header';

interface LayoutProps {
  header: Header;
}

export function Layout(props: LayoutProps) {
  const { header } = props;
  return <div>{header}</div>;
}
