
let body = document.querySelector('body');

fetch('https://dummyjson.com/users')
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch user data');
        }
        return response.json();
    })
    .then(data => {

        data.users.map((user) => {

            let div = document.createElement('div');
            let heading = document.createElement('h1');
            let uname = document.createElement('h2');
            let uage = document.createElement('h3');
            let uemail = document.createElement('h3');
            let uphone = document.createElement('h3');
            let ugender = document.createElement('h3');
            let ucity = document.createElement('h3');
            let ustate = document.createElement('h3');
            let ucompany = document.createElement('h3');
            let ubloodgroup = document.createElement('h3');

            div.setAttribute('class', 'user');

            div.appendChild(heading);
            div.appendChild(uname);
            div.appendChild(uage);
            div.appendChild(uemail);
            div.appendChild(uphone);
            div.appendChild(ugender);
            div.appendChild(ucity);
            div.appendChild(ustate);
            div.appendChild(ucompany);
            div.appendChild(ubloodgroup);

            body.appendChild(div);

            heading.textContent = 'User Details';

            uname.textContent = `Name: ${user.firstName} ${user.lastName}`;

            uage.textContent = `Age: ${user.age}`;

            uemail.textContent = `Email: ${user.email}`;

            uphone.textContent = `Phone: ${user.phone}`;

            ugender.textContent = `Gender: ${user.gender}`;

            ucity.textContent = `City: ${user.address.city}`;

            ustate.textContent = `State: ${user.address.state}`;

            ucompany.textContent = `Company: ${user.company.name}`;

            ubloodgroup.textContent = `Blood Group: ${user.bloodGroup}`;

        });

    })
    .catch(error => {
        console.error('Error fetching user data:', error);
    });
