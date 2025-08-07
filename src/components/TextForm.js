import React, { useState } from 'react';

export default function TextForm(props) {
  const handleUpClick1 = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase!", "success");
  };

  const handleUpClick2 = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase!", "success");
  };

  const handleUpClick3 = () => {
    let newText = "";
    setText(newText);
    props.showAlert("Text cleared!", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const [text, setText] = useState('');

  return (
    <>
      <div className="container" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            id="myBox"
            rows="8"
            style={{
              backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
              color: props.mode === 'dark' ? 'white' : '#042743'
            }}
          ></textarea>
        </div>
        <button className='btn btn-primary mx-2' onClick={handleUpClick1}>Convert to Uppercase</button>
        <button className='btn btn-primary mx-2' onClick={handleUpClick2}>Convert to Lowercase</button>
        <button className='btn btn-primary mx-2' onClick={handleUpClick3}>Clear Text</button>
      </div>

      <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        <h1>Your Text Summary</h1>
        <p>{text.trim().split(/\s+/).filter(word => word.length !== 0).length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").filter(word => word.length !== 0).length} minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : 'Nothing to preview!'}</p>
      </div>
    </>
  );
}
