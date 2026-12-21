interface ErrorStateProps{
  message:string;
}
export function ErrorState ({message}: ErrorStateProps) {
    return(
        <div style={{textAlign: "center",padding: '40px', color:'#B91C1C'}}>
            <h3> Something went wrong</h3>
            <p>{message}</p>
        </div>
    );
}