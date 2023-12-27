import React, { useEffect, useState } from 'react';
import Item from './Item';
import Select from './Select';
import useInput from '../hooks/useInput';

function List({
    onSave,
}) {
  const [aspekPenilaian, setAspekPenilaian] = useState({});
  const [aspek1, setAspek1] = useState({"aspek_penilaian_1": 1})
  const [aspek2, setAspek2] = useState({"aspek_penilaian_2": 1})
  const [aspek3, setAspek3] = useState({"aspek_penilaian_3": 1})
  const [aspek4, setAspek4] = useState({"aspek_penilaian_4": 1})

  const gradeChange = ({ aspekId, value }) => {
    if (aspekId == 'aspek_penilaian_1') {
        setAspek1({"aspek_penilaian_1": value})
    } else if (aspekId == 'aspek_penilaian_1') {
        setAspek2({"aspek_penilaian_2": value})
    } else if (aspekId == 'aspek_penilaian_1') {
        setAspek3({"aspek_penilaian_3": value})
    } else {
        setAspek4({"aspek_penilaian_4": value})
    }
  };

//   useEffect(() => {

//   }, gradeChange)

  const save = ({aspek1, aspek2, aspek3, aspek4}) => {
    // e.stopPropagation();
    // setAspekPenilaian(aspek1)
    console.log(aspek1)
    console.log(aspek2)
    console.log(aspek3)
    console.log(aspek4)
    // console.log(aspekPenilaian)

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
                        <Select id={"aspek_penilaian_1"} gradeChange={gradeChange} />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_2"} gradeChange={gradeChange} />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_3"} gradeChange={gradeChange} />
                    </td>
                    <td>
                        <Select id={"aspek_penilaian_4"} gradeChange={gradeChange} />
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
