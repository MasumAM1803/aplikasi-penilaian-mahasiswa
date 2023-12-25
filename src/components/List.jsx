import React from 'react';
import Item from './Item';

function List({
    students, onSave,
}) {
  return (
      <div>
        <table>
            <thead>
                <tr>
                    <td></td>
                    <td>Aspek Penilaian 1</td>
                    <td>Aspek Penilaian 2</td>
                    <td>Aspek Penilaian 3</td>
                    <td>Aspek Penilaian 4</td>
                </tr>
            </thead>
            <tbody>
                
                    {
                        students.map((student) => (
                        <Item
                            key={student.id}
                            {...student}
                            save={onSave}
                        />
                        ))
                    }
            </tbody>
        </table>
      </div>
  );
}

export default List;
