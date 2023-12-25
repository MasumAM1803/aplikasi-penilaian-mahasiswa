
import React from 'react';

function Item({
  id,
  name,
}) {
  const onProgressTask = (event) => {
    event.stopPropagation();
    progressTask(id);
  };
  return (
    <tr>
        <td>
            <p>{name}</p>
        </td>
        <td>
            <select name="" id=""></select>
        </td>
        <td>
            <select name="" id=""></select>
        </td>
        <td>
            <select name="" id=""></select>
        </td>
        <td>
            <select name="" id=""></select>
        </td>
    </tr>
  );
}

export default Item;
