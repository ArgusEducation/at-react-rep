import React from 'react';
import s from './header.module.sass';
import { Logo } from './Logo';

interface HeaderProps {
  logo: string;
  children?: React.ReactNode;
}

export function Header(props: HeaderProps) {
  const { logo, children } = props;
  return (
    <div className={s.header}>
      {<Logo text={logo} />}
      <div>{children}</div>
    </div>
  );
}
