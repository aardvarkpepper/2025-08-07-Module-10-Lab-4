import { useNavigate } from 'react-router-dom';

export const MyComponent = () => {
  const navigate = useNavigate();
  
  const handleSubmit = () => {
    navigate('/dashboard');
  }

  const goToPrevious = () => {
    navigate(-1);
  }

  return (
    <div>
      <button onClick = {handleSubmit}>Submit and Go To Dashboard</button>
      <button onClick = {goToPrevious}>Go Back</button>
    </div>
  )
}