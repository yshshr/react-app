function ComList(){
  const animals=['Lion','Cow','Snake','Lizard'];

  return (
    <div>
      <h1>Animals: </h1>
      {/* <ul>
        {animals.map(animal=>{
          return <li key={animal}>{animal}</li>
        })}
      </ul> */}
      <List animals={animals}/>
    </div>
  );
}

function ListItem(props){
  return <li>{props.animal}</li>
}

function List(props){
  if(!props.animals){
    return <div>Loading...</div>;
  }
  if(props.animals.length===0){
    return <div>There are no animals in the list!</div>
  }
  return (
    <ul>
      {props.animals.map(animal=>{
        return <ListItem key={animal} animal={animal} />
        // return animal.startsWith('L') && <li key={animal}>{animal}</li>;
      })}
    </ul>
  );
}

export {ComList}