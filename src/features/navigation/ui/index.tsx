import React from "react";

interface Props {
  className?: string;
}

export const Index: React.FC<Props> = ({ className }) => {
  return <div className={className}></div>;
};

export default Index;
