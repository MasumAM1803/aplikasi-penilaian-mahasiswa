import React, { useState } from 'react';
import Item from './Item';
import Select from './Select';
import useInput from '../hooks/useInput';

function List({
    onSave,
}) {
  const [aspek1, setAspek1] = useInput(1);
  const [aspek2, setAspek2] = useInput(1);
  const [aspek3, setAspek3] = useInput(1);
  const [aspek4, setAspek4] = useInput(1);
  //const [selectValue, setSelectValue] = useInput();
  const [grade, setGrade] = useState({});

  //console.log(selectValue);

  const gradeChange = ({ gradeValue }) => {
    console.log(gradeValue)
  };

  const save = (e, aspek1, aspek2, aspek3, aspek4) => {
    // e.stopPropagation();
    console.log(aspek1)
    // onSave(selectValue);
  }
  return (
    <>
      <h1>Aplikasi Penilaian Mahasiswa</h1>
      <form>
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
                <tr>
                    <td>
                        <input style={{ border: "none", backgroundColor: "transparent"}} type="text" disabled value="mahasiswa_1" />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_1"} selectValue={aspek1} setSelectValue={setAspek1} gradeChange={gradeChange} />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_2"} selectValue={aspek2} setSelectValue={setAspek2} gradeChange={gradeChange} />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_3"} selectValue={aspek3} setSelectValue={setAspek3} gradeChange={gradeChange} />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_4"} selectValue={aspek4} setSelectValue={setAspek4} gradeChange={gradeChange} />
                    </td>
                </tr>
            </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "end", marginTop: "40px" }}>
            <button type="button" onClick={() => save({aspek1, aspek2, aspek3, aspek4})}>Simpan</button>
        </div>
      </form>
      </>
  );
}

export default List;
