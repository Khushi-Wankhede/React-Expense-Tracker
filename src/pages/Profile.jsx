
const Profile = () => {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const userName = currentUser ? currentUser.name : "User";
    const userEmail = currentUser ? currentUser.email : "";

    return (
        <div className="container-fluid p-4 dashboard-content">

            <h2 className="mb-2">My Profile</h2>

            <p className="text-muted fst-italic mb-4">
                Manage your personal information
            </p>

            <div className="card p-4 shadow-sm">

                <div className="text-center mb-4">

                    <div
                        className="rounded-circle text-white d-flex justify-content-center align-items-center mx-auto"
                        style={{ width: "80px", height: "80px", fontSize: "30px", background:"#A29BFE" }}
                    >
                        {userName.charAt(0).toUpperCase()}
                    </div>

                    <h5 className="mt-3 mb-1">{userName}</h5>

                    <p className="text-muted">User Account</p>

                </div>

                <form>

                    <div className="mb-3">
                        <label className="form-label">Full Name</label>

                        <input
                            type="text"
                            className="form-control"
                            value={userName}
                            readOnly
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email Address</label>

                        <input
                            type="email"
                            className="form-control"
                            value={userEmail}
                            readOnly
                        />
                    </div>

                </form>

            </div>

        </div>
    );
};

export default Profile;
