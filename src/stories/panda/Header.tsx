import React from 'react';
import s from './header.module.sass';
import { Logo } from './Logo';

interface HeaderProps {
  logo: string;
}

export function Header(props: HeaderProps) {
  const { logo } = props;
  return <div className={s.header}>{<Logo text={logo} />}</div>;
}
