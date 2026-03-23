import React from 'react'
import BackBtn from '../../../BackBtn'
import './style.scss'
export default function StudentsTable({ section, students, onBack, onSelectStudent }) {
  return (
    <div className="students-table">
      <div className="students-table__header">
        <BackBtn className="students-table__back" onClick={onBack} />
        <div className="students-table__title">
          {section.className} • Section {section.name}
        </div>
        <div className="students-table__stats">
          <div className="students-table__stat"><span>Capacity:</span> {section.capacity}</div>
          <div className="students-table__stat"><span>Enrolled:</span> {section.enrolled}</div>
        </div>
      </div>
      <div className="students-table__container">
        <table className="students-table__table">
          <thead>
            <tr>
              <th>Roll No.</th>
              <th>Name</th>
              <th>Guardian</th>
              <th>Contact</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.roll} onClick={() => onSelectStudent && onSelectStudent(s)}>
                <td>{s.roll}</td>
                <td>{s.name}</td>
                <td>{s.guardian}</td>
                <td>{s.phone}</td>
                <td>
                  <span className={`students-table__badge students-table__badge--${s.status}`}>
                    {s.status === 'active' ? 'Active' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
// import React from 'react'
// import BackBtn from '../../../BackBtn'
// import './style.scss'

// export default function StudentsTable({ section, students, onBack, onSelectStudent }) {
//   return (
//     <div className="students-table">
//       <div className="students-table__header">
//         <BackBtn className="students-table__back" onClick={onBack} />
//         <div className="students-table__title">
//           {section.className} • Section {section.name}
//         </div>
//         <div className="students-table__stats">
//           <div className="students-table__stat"><span>Capacity:</span> {section.capacity}</div>
//           <div className="students-table__stat"><span>Enrolled:</span> {section.enrolled}</div>
//         </div>
//       </div>

//       <div className="students-table__container">
//         <table className="students-table__table">
//           <thead>
//             <tr>
//               <th>Roll No.</th>
//               <th>Name</th>
//               <th>Guardian</th>
//               <th>Contact</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {students.map((s) => (
//               <tr key={s.roll} onClick={() => onSelectStudent && onSelectStudent(s)}>
//                 <td>{s.roll}</td>
//                 <td>{s.name}</td>
//                 <td>{s.guardian}</td>
//                 <td>{s.phone}</td>
//                 <td>
//                   <span className={`students-table__badge students-table__badge--${s.status}`}>
//                     {s.status === 'active' ? 'Active' : 'Pending'}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }


