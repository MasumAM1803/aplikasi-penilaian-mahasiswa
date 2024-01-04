import React, { useEffect, useState } from 'react';
import Item from './Item';
import Select from './Select';
import useInput from '../hooks/useInput';

function List({
    assessmentAspects, onSave,
}) {

  const save = ({assessmentAspects}) => {
    console.log(assessmentAspects)
    // onSave(aspekPenilaian);
  }

  let rows = []
  let i = 0
  let length = 10
  while (++i <= length) rows.push(i)
  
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
                {
                    rows.map(function(i) {
                        return(
                            <tr key={i}>
                                <td>
                                    <input style={{ border: "none", backgroundColor: "transparent" }} type="text" disabled value={"mahasiswa_"+i} />
                                </td>
                                <td>
                                    <Select id={"aspek_penilaian_1"} idStudent={"mahasiswa_"+i} />
                                </td><td>
                                    <Select id={"aspek_penilaian_2"} idStudent={"mahasiswa_"+i} />
                                </td><td>
                                    <Select id={"aspek_penilaian_3"} idStudent={"mahasiswa_"+i} />
                                </td><td>
                                    <Select id={"aspek_penilaian_4"} idStudent={"mahasiswa_"+i} />
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "end", marginTop: "40px" }}>
            <button type="button" onClick={() => save({assessmentAspects})}>Simpan</button>
        </div>
      </form>
      </>
  );
}

export default List;
