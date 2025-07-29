import React, { useState } from 'react';
import { Button, Label, Select, TextInput } from 'flowbite-react';
import axios from 'axios';
import Swal from 'sweetalert2'; 
import '../style/loader.css'; 

export const Mapping = () => {
 
  const [Input, setInput] = useState({
    type: '',
    monthperiod: '',
    month: '',
    year: ''
  });

  
  const [loading, setLoading] = useState(false);


  const submit = async () => {
    setLoading(true); 
    let [year, month] = Input.monthperiod.split("-");
    console.log(month);
    console.log(year);
    setInput((prevInput) => ({
      ...prevInput,
      month: month,
      year: year,
    }));
    if (!Input.monthperiod) {
      // Trigger SweetAlert2
      Swal.fire({
        title: 'Missing Input!',
        text: 'Please fill in all required fields.',
        icon: 'danger',
        confirmButtonText: 'OK',
      });
      setLoading(false); // Ensure loading is stopped
      return; // Stop the execution
    }

   // setTimeout(async () => {
      try {
       
        console.log('Form Data:', Input);
        
        const response = await axios.get('/run_mapping', {
          params: {
            month: month,
            year: year,
          },
        });
        
        
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Mapping is updated successfully!',
          //timer: 2000, // Show for 2 seconds
          timerProgressBar: true,
          showConfirmButton: true, // Show the "OK" button
        });
      } catch (error) {
        console.error('Form submission error:', error);

        // Show error message with SweetAlert (2-second timer)
        Swal.fire({
          icon: 'error',
          title: 'Error!',
          text: 'An error occurred while submitting the form.',
          timer: 2000, // Show for 2 seconds
          timerProgressBar: true,
          showConfirmButton: true, // Show the "OK" button
        });
      } finally {
        setLoading(false); // Stop loading spinner after form submission
      }
   // }, 3000); // Delay the submission by 2 seconds (2000 milliseconds)
  };

  return (
    <div className="relative">
      {/* Main content */}
      <div className={`flex justify-center items-center min-h-screen bg-gray-100 ${loading ? 'filter blur-sm' : ''}`}>
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">Mapping</h3>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="monthperiod" value="Month and Year" />
              </div>
              <TextInput
                id="monthperiod"
                name="monthperiod"
                type="month"
                value={Input.monthperiod}
                required
                onChange={(e) => setInput({ ...Input, [e.target.name]: e.target.value })}
              />
            </div>

            <div className="flex justify-center gap-4">
              <Button
                style={{ backgroundColor: "#FF8A27" }}
                type="button"
                onClick={submit}
                disabled={loading} // Disable the button while loading
              >
                Run mapping
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Loader that stays in the center */}
      {loading && (
        <div className="absolute inset-0 flex justify-center items-center z-10 bg-black bg-opacity-50">
          <span className="loader"></span> {/* Loader element */}
        </div>
      )}
    </div>
  );
};

export default Mapping;
