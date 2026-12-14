
import React from 'react';

interface HiProps {
  children: React.ReactNode;
}

const Hi: React.FC<HiProps> = ({ children }) => {
  return (
    <div className="alert alert-success">
      {children}
    </div>
  );
};

export default Hi;