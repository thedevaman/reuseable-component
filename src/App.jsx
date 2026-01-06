import Button from "./components/ui/Button";


const App = ()=>{

  return(
  <div className="bg-gray-300 h-screen">
  <div className="w-9/12 mx-auto bg-white p-16 min-h-screen">
  <Button loading={true}>Default</Button>
  <h1 className="font-bold text-4xl mb-4">Large Buttons</h1>
  <div className="flex gap-12 items-center">
      <Button type="primary" size="lg" onClick={()=>alert()}>Register</Button>
      <Button type="danger" size="lg" onClick={()=>console.log('Hello')}>Delete</Button>
      <Button type="success" size="lg">Submit</Button>
  </div> 

   <h1 className="font-bold text-4xl mb-4 mt-8">Medium Buttons</h1>
  <div className="flex gap-12 items-center">
      <Button type="primary" size="md">Register</Button>
      <Button type="danger" size="md">Delete</Button>
      <Button type="success" size="md">Submit</Button>
  </div>    

   <h1 className="font-bold text-4xl mb-4 mt-8">Small Buttons</h1>
  <div className="flex gap-12 items-center">
      <Button type="primary" size="sm">Register</Button>
      <Button type="danger" size="sm">Delete</Button>
      <Button type="success" size="sm">Submit</Button>
  </div> 
  </div>
  </div>
  )

}

export default App