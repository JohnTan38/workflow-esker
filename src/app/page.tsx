"use client"

import React, { useState } from 'react';
import Image from 'next/image';

// The main App component, simulating a multi-page Next.js app with state
const App = () => {
  // State to manage the current page view
  const [currentPage, setCurrentPage] = useState('purpose');

  // Page 1: Displays the purpose of the Esker System
  const EskerPurposePage = () => (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-extrabold text-indigo-800 mb-6 border-b-2 pb-2">Esker System</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Purpose</h3>
          <p className="text-gray-700 leading-relaxed">
            Invoice verification and approval (by HOD) and business process automation pipeline.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Processes</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Invoice data extraction by Esker AI.</li>
            <li>Automated update of invoice details to SAP (RPA).</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Components</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Outlook Email</li>
            <li>Esker Invoice Processing Software</li>
            <li>RPA (Robotic Process Automation)</li>
            <li>SAP</li>
          </ul>
        </div>
      </div>
    </div>
  );

  // Page 2: Displays the components and workflow
  const ComponentsWorkflowPage = () => (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-extrabold text-indigo-800 mb-6 border-b-2 pb-2">Esker Business Process Automation Workflow</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Workflow Description</h3>
          <p className="text-gray-700 leading-relaxed">
            This flowchart illustrates the steps in the Esker Business Process Automation pipeline.
          </p>
          <ol className="list-decimal list-inside text-gray-700 space-y-1 mt-2">
            <li>Vendor Invoices are sent to the Outlook Email Inbox.</li>
            <li>Invoices are processed by the Esker Invoice Processing System, which extracts invoice details.</li>
            <li>The extracted details are then automatically updated in SAP via RPA.</li>
            <li>The Esker Invoice Processing System interacts with the Invoice details extraction component to facilitate the extraction process.</li>
          </ol>
        </div>
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Workflow Diagram</h3>
          {/* Using the image URL from the user's uploaded files */}
          <Image 
              src="/components_workflow_esker.png"
              alt="Esker Business Process Automation Workflow Diagram"
              width={800}
              height={600}
              className="w-full h-auto rounded-lg shadow-md"
              priority={false}
              onError={(e) => {
                console.error('Image failed to load:', e);
                e.currentTarget.style.display = 'none';
              }}
            />
        </div>
      </div>
    </div>
  );

  // Render the selected page based on the currentPage state
  const renderPage = () => {
    switch (currentPage) {
      case 'purpose':
        return <EskerPurposePage />;
      case 'workflow':
        return <ComponentsWorkflowPage />;
      default:
        return <EskerPurposePage />;
    }
  };

  return (
    // Tailwind CSS script for utility classes
    <>
      <div className="min-h-screen bg-slate-100 font-[Inter] p-8 flex flex-col items-center">
        <header className="w-full max-w-4xl bg-white p-4 rounded-xl shadow-lg mb-8 flex justify-center space-x-6 border-b-2 border-gray-200">
          <nav>
            <ul className="flex space-x-4">
              <li>
                <button
                  onClick={() => setCurrentPage('purpose')}
                  className={`py-2 px-4 rounded-md font-medium text-lg transition-all duration-300 ${
                    currentPage === 'purpose'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Esker System Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('workflow')}
                  className={`py-2 px-4 rounded-md font-medium text-lg transition-all duration-300 ${
                    currentPage === 'workflow'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Components Workflow
                </button>
              </li>
            </ul>
          </nav>
        </header>

        <main className="w-full max-w-4xl">
          {renderPage()}
        </main>
      </div>
    </>
  );
};

export default App;
