function getUser() {
  let username = document.getElementById("username").value;
  let profile = document.getElementById("profile");

  fetch(`https://api.github.com/users/${username}`)
    .then((response) => response.json())
    .then((user) => {
      profile.innerHTML = user.message
        ? "User not found"
        : `
                <div>
                    <img src="${user.avatar_url}" alt="Profile Image" width="150">
                    <p>Username: ${user.name || "No Name"}</p>
                    <p>Bio: ${user.bio || "No Bio"}</p>
                    <p>Followers: ${user.followers}</p>
                    <p>Following: ${user.following}</p>
                </div>

                 <a href="${user.html_url}" target="_blank">
                            View GitHub Profile
                        </a>
                `;
    });
}
