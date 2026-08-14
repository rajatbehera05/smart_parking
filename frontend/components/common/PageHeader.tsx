import React from "react";

interface PageHeaderProps {
  title: string;
  breadcrumb?: string[];
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumb = [], actions }) => {
  return (
    <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <nav className="text-sm text-slate-400">{breadcrumb.join(" / ")}</nav>
        <h1 className="text-2xl font-semibold mt-1 text-white">{title}</h1>
      </div>
      <div className="mt-4 sm:mt-0">{actions}</div>
    </header>
  );
};

export default PageHeader;
