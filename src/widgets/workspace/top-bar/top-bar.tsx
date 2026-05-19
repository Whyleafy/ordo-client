import React from "react";
import classes from "./top-bar.module.scss";

interface Props {
  className?: string;
}

export const TopBar: React.FC<Props> = ({ className }) => {
  return <div className={className}></div>;
};

export default TopBar;
