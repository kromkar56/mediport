import { useAuthStore } from '../store/useAuthStore';

export default function Profile(){
  const user = useAuthStore(s=>s.user);

  return (
    <div className="card mb-3">
      <div className="card-header">Profile</div>
      <div className="card-body">
        {user ? (
          <div>
            <div><strong>{user.name}</strong></div>
            <div className="small text-muted">{user.email}</div>
            <button className="btn btn-outline-primary btn-sm mt-2">Edit</button>
          </div>
        ) : (
          <div className="text-muted">Not signed in</div>
        )}
      </div>
    </div>
  );
}
