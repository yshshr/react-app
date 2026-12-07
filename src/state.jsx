import {useState} from 'react'

export function Person() {
  const [person, setPerson] = useState({ firstName: "John", lastName:'smith',age: 100 });

  const fullName=person.firstName + ' ' + person.lastName;

  const handleChange=(label)=>{
    return (e)=>{
      setPerson({...person,[label]:e.target.value});
    }
  }

  const handleIncreaseAge = () => {
    // console.log("in handleIncreaseAge (before setPerson call): ", person);
    setPerson((prePerson)=>({ ...prePerson, age: prePerson.age + 1 }));
    setPerson((prePerson)=>({ ...prePerson, age: prePerson.age + 1 }));
    // we've called setPerson, surely person has updated?
    // console.log("in handleIncreaseAge (after setPerson call): ", person);
  };

  // this console.log runs every time the component renders
  // what do you think this will print?
  console.log("during render: ", person);

  return (
    <>
      <h1>{fullName}</h1>
      <h2>{person.age}</h2>
      <button onClick={handleIncreaseAge}>Increase age</button>
      <Input value={person.firstName} label='first name' onchange={handleChange('firstName')}/>
      <Input value={person.lastName} label='last name' onchange={handleChange('lastName')}/>
    </>
  );
}

function Input({value,label,onchange}){
  return <label>{label+': '} <input type='text' value={value} onChange={onchange}></input></label>;
}

export function CustomInput() {
  const [value, setValue] = useState("");

  return (
    <input
      type="text"
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  );
}

