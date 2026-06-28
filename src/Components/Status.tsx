type StatusProps = {
  status: 'loading' | 'error' | 'success';
};

const Status = ({ status }: StatusProps) => {
  let message;
  
  if (status === 'error') {
    message = "The error Message";
  } else if (status === 'success') {
    message = "It is success";
  } else if (status === 'loading') {
    message = "loading";
  }

  return (
    <div>
      <h2>Status - {message}</h2>
    </div>
  );
};

export default Status;
