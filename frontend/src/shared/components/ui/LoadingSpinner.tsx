type LoadingSpinnerProps = {
  label?: string;
};

const LoadingSpinner = ({ label = 'Loading stories' }: LoadingSpinnerProps) => (
  <div className='loading-state' role='status' aria-live='polite'>
    <span className='loading-state__spinner' aria-hidden='true' />
    <span>{label}</span>
  </div>
);

export default LoadingSpinner;
