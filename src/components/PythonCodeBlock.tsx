import React from 'react';

interface PythonCodeBlockProps {
  code: string;
  title?: string;
  description?: string;
}

export default function PythonCodeBlock({ code, title, description }: PythonCodeBlockProps) {
  return (
    <div className="mt-4">
      {title && (
        <h4 className="text-sm font-semibold text-gray-800 mb-2">{title}</h4>
      )}
      {description && (
        <p className="text-xs text-gray-600 mb-3">{description}</p>
      )}
      <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs text-gray-400">Python</span>
        </div>
        <pre className="p-4 overflow-x-auto">
          <code className="text-sm text-gray-100 font-mono leading-relaxed whitespace-pre">
            {code.split('\n').map((line, i) => {
              const commentIndex = line.indexOf('#');
              if (commentIndex !== -1) {
                return (
                  <React.Fragment key={i}>
                    {line.substring(0, commentIndex)}
                    <span className="italic text-gray-500">{line.substring(commentIndex)}</span>
                    {'\n'}
                  </React.Fragment>
                );
              }
              return line + '\n';
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}

