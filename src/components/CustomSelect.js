import React from 'react';
import Select from 'react-select';

const CustomSelect = ({ value, onChange, options, placeholder, id, name }) => {
  return (
    <Select
      id={id}
      name={name}
      value={options.find(option => option.value == value)}// Set selected option
      onChange={onChange} // Handle the change
      options={options} // Provide options to react-select
      placeholder={placeholder} // Placeholder text
      isClearable // Allow clearing the selection
      isSearchable // Enable search functionality
    />
  );
};

export default CustomSelect;
