import React,{useState} from 'react'

const Api4 = () => {
  const[title,setTitle]=useState("");
  const[body,setBody]=useState("");
  const[userId,setUserId]=useState("");
  const[data,setData]=useState(null);

const handleSubmit=async(e)=>{
  e.preventDefault();
  const newData={ 
    title:title,
    body:body,
    userId:userId,
  };
  try{
    const res=await fetch("https://jsonplaceholder.typicode.com/posts",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify(newData),
    });
    const result=await res.json();
    setData(result);
  }catch(error){
    console.error("Error:",error);
  }
};

const handleChange=(e)=>{
  const {name,value}=e.target;
  if(name==="title"){
    setTitle(value);
  }else if(name==="body"){
    setBody(value);
  }else if(name==="userId"){
    setUserId(value);
  }
};

  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <h1>POST API Example</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={title}
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          name="body"
          placeholder="Body"
          value={body}
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          name="userId"
          placeholder="User ID"
          value={userId}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
      {data && (
        <div>
          <h2>Response:</h2>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
      
    </div>

  );
}

export default Api4