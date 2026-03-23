import React from 'react';
import './style.scss';

export default function AdministrationTable({ staff, onSelectStaff }) {
  return (
    <div className="administration-table">
      <div className="administration-table__header">
        <div className="administration-table__title">Direct Staff</div>
        <div className="administration-table__stats">
          <div className="administration-table__stat"><span>Total:</span> {staff.length}</div>
          <div className="administration-table__stat"><span>Active:</span> {staff.filter(s => s.status === 'active').length}</div>
        </div>
      </div>

      <div className="administration-table__container">
        <table className="administration-table__table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Contact</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member.id} onClick={() => onSelectStaff && onSelectStaff(member)}>
                <td>{member.id}</td>
                <td>{member.name}</td>
                <td>{member.position}</td>
                <td>{member.department}</td>
                <td>{member.phone}</td>
                <td>
                  <span className={`administration-table__badge administration-table__badge--${member.status}`}>
                    {member.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
// import React from 'react';
// import './style.scss';

// export default function AdministrationTable({ staff, onSelectStaff }) {
//   return (
//     <div className="administration-table">
//       <div className="administration-table__header">
//         <div className="administration-table__title">Direct Staff</div>
//         <div className="administration-table__stats">
//           <div className="administration-table__stat"><span>Total:</span> {staff.length}</div>
//           <div className="administration-table__stat"><span>Active:</span> {staff.filter(s => s.status === 'active').length}</div>
//         </div>
//       </div>

//       <div className="administration-table__container">
//         <table className="administration-table__table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Position</th>
//               <th>Department</th>
//               <th>Contact</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {staff.map((member) => (
//               <tr key={member.id} onClick={() => onSelectStaff && onSelectStaff(member)}>
//                 <td>{member.id}</td>
//                 <td>{member.name}</td>
//                 <td>{member.position}</td>
//                 <td>{member.department}</td>
//                 <td>{member.phone}</td>
//                 <td>
//                   <span className={`administration-table__badge administration-table__badge--${member.status}`}>
//                     {member.status === 'active' ? 'Active' : 'Inactive'}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

