
import React from 'react';
import Select from './Select';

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
          <Select id={id+"a"} />
        </td>
        <td>
          <Select id={id+"b"} />
        </td>
        <td>
          <Select id={id+"c"} />
        </td>
        <td>
          <Select id={id+"c"} />
        </td>
    </tr>
  );
}

export default Item;
