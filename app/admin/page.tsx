export default function AdminHome() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="text-center">
        <h1 
          className="heading-1"
          style={{ 
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--font-size-5xl)',
            fontWeight: 'var(--font-weight-medium)',
            color: 'var(--foreground)',
            letterSpacing: 'var(--letter-spacing-wider)'
          }}
        >
          Admin Dashboard
        </h1>
        <p 
          className="mt-4"
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-medium)',
            color: '#059669',
            letterSpacing: 'var(--letter-spacing-wider)',
            textTransform: 'uppercase'
          }}
        >
          System Management
        </p>
      </div>
    </div>
  );
}
