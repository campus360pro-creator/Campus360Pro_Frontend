import React from 'react';
import Avatar from '../Avatar';
import './style.scss';

/**
 * CustomTable Component
 * A reusable table component that accepts column definitions and data array
 * 
 * @param {Array} columns - Column configuration array
 * @param {Array} data - Array of data objects to display
 * @param {string} className - Optional additional className
 * @param {string} emptyMessage - Message to show when no data
 */
const CustomTable = ({ 
  columns = [], 
  data = [], 
  className = '',
  emptyMessage = 'No data found.'
}) => {
  const renderCell = (column, row, rowIndex) => {
    // If custom render function provided, use it
    if (column.render) {
      return column.render(row, rowIndex);
    }

    // Special handling for avatar type
    if (column.type === 'avatar') {
      const name = column.nameKey ? row[column.nameKey] : row.name || '';
      const id = column.idKey ? row[column.idKey] : row.id || '';
      const initials = column.initialsKey ? row[column.initialsKey] : row.initials || '';
      const avatarUrl = column.avatarKey ? row[column.avatarKey] : row.avatarUrl;

      return (
        <div className="custom-table__employee">
          <Avatar
            className="custom-table__avatar"
            name={name}
            src={avatarUrl}
            initials={initials}
            size={40}
            colorIndex={0}
          />
          <div className="custom-table__employee-info">
            <span className="custom-table__employee-name">{name}</span>
            <span className="custom-table__employee-id">{id}</span>
          </div>
        </div>
      );
    }

    // Special handling for status badge
    if (column.type === 'status') {
      const status = row[column.key] || row.status || '';
      const statusMap = column.statusMap || {};
      const displayValue = statusMap[status] || status;

      return (
        <span className={`custom-table__status-badge custom-table__status-badge--${status}`}>
          {displayValue}
        </span>
      );
    }

    // Default: get value from row using column key
    const value = row[column.key];
    
    // Format currency if needed
    if (column.format === 'currency') {
      const prefix = column.currencyPrefix || '₹';
      return `${prefix}${Number(value || 0).toLocaleString()}`;
    }

    // Format number if needed
    if (column.format === 'number') {
      return Number(value || 0).toLocaleString();
    }

    return value;
  };

  return (
    <div className={`custom-table ${className}`}>
      <div className="custom-table__container">
        <div className="custom-table__wrapper">
          <table className="custom-table__table">
            <thead>
              <tr>
                {columns.map((column, index) => {
                  const alignment = column.align || 'left';
                  const alignmentClass = `custom-table__header-${alignment}`;
                  return (
                    <th
                      key={column.key || index}
                      className={`${column.headerClassName || ''} ${alignmentClass}`.trim()}
                      style={{
                        textAlign: alignment
                      }}
                    >
                      {column.header}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((row, rowIndex) => (
                  <tr key={row.id || rowIndex}>
                    {columns.map((column, colIndex) => {
                      const alignment = column.align || 'left';
                      const alignmentClass = `custom-table__cell-${alignment}`;
                      const combinedClassName = `${column.cellClassName || ''} ${alignmentClass}`.trim();
                      return (
                        <td
                          key={column.key || colIndex}
                          className={combinedClassName}
                          style={{
                            textAlign: alignment
                          }}
                        >
                          {renderCell(column, row, rowIndex)}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="custom-table__empty" colSpan={columns.length}>
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomTable;
