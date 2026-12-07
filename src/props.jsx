function Button({text='Click Me!',color='blue',fontSize=12,handleClick}){
  const buttonStyle={
    color: color,
    fontSize: fontSize+'px'
  };

  return (
    <button onClick={handleClick} style={buttonStyle}>{text}</button>
  )
}

export default function Props(){
function handleButtonClick(url){
  window.location.href=url;
}

const curried=(func)=>{
  return function paramFunc(a){
    return function pFunc(){
      func(a);
    } 
  }
}

const curriedBtnClick=curried(handleButtonClick);

  return (
    <div>
      <Button handleClick={curriedBtnClick('https://www.theodinproject.com')}/>
      <Button text="Don't Click Me!" color='red' />
      <Button fontSize={20} />
    </div>
  );
}