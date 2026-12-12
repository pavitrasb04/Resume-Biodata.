* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #f4f7fc;
    color: #26334a;
}

/* Navigation bar */

header {
    background: #101d3a;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

.logo {
    font-size: 25px;
    font-weight: bold;
    color: #55c7ff;
}

nav {
    display: flex;
    gap: 25px;
    flex-wrap: wrap;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: 500;
    transition: 0.3s;
}

nav a:hover,
nav a.active {
    color: #55c7ff;
}

/* Home page */

.home {
    min-height: 78vh;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 50px 10%;
    gap: 40px;
}

.home-content {
    max-width: 600px;
}

.tag {
    color: #1685d8;
    font-weight: bold;
    letter-spacing: 3px;
    margin-bottom: 15px;
}

.home h1 {
    font-size: 45px;
    color: #101d3a;
    margin-bottom: 10px;
}

.home h1 span {
    color: #1685d8;
}

.home h2 {
    margin-bottom: 20px;
    color: #53627b;
}

.home p {
    line-height: 1.8;
}

.profile-circle {
    width: 230px;
    height: 230px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1685d8, #55c7ff);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 65px;
    font-weight: bold;
    box-shadow: 0 15px 35px #1685d844;
}

.profile-circle.small {
    width: 110px;
    height: 110px;
    font-size: 35px;
    margin: 0 auto 20px;
}

/* Buttons */

.buttons {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 25px;
}

.btn {
    display: inline-block;
    background: #1685d8;
    color: white;
    text-decoration: none;
    border: none;
    border-radius: 7px;
    padding: 12px 22px;
    cursor: pointer;
    font-size: 15px;
    transition: 0.3s;
    margin-top: 15px;
}

.btn:hover {
    background: #101d3a;
    transform: translateY(-3px);
}

.btn.outline {
    background: transparent;
    color: #1685d8;
    border: 2px solid #1685d8;
}

/* Common page design */

.container {
    width: 85%;
    max-width: 1000px;
    margin: 50px auto;
}

.heading {
    text-align: center;
    color: #101d3a;
    font-size: 38px;
}

.subtitle {
    text-align: center;
    color: #78849a;
    margin: 10px 0 30px;
}

.card {
    background: white;
    padding: 28px;
    border-radius: 12px;
    margin-bottom: 25px;
    box-shadow: 0 5px 20px #0000000d;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px #00000014;
}

.card h2 {
    color: #1685d8;
    margin-bottom: 15px;
}

.card p {
    line-height: 1.8;
}

/* Education table */

table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}

th, td {
    padding: 14px;
    border: 1px solid #e2e8f0;
    text-align: left;
}

th {
    background: #101d3a;
    color: white;
}

tr:nth-child(even) {
    background: #f0f6ff;
}

/* Skills */

.skills {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.skills span {
    background: #e4f3ff;
    color: #0875bd;
    padding: 9px 18px;
    border-radius: 25px;
    font-weight: bold;
}

.card ul {
    padding-left: 25px;
    line-height: 2;
}

/* Biodata */

.biodata-card {
    max-width: 650px;
    margin: auto;
    text-align: center;
}

.info {
    text-align: left;
    margin-top: 25px;
}

.info p {
    padding: 12px;
    border-bottom: 1px solid #e5eaf0;
}

/* Contact */

.contact-card {
    max-width: 600px;
    margin: auto;
    text-align: center;
}

.contact-card p {
    margin: 20px 0;
}

.contact-card a:not(.btn) {
    color: #1685d8;
    text-decoration: none;
}

/* Footer */

footer {
    background: #101d3a;
    color: white;
    text-align: center;
    padding: 20px;
    margin-top: 50px;
}

/* Mobile responsive */

@media (max-width: 700px) {

    header {
        flex-direction: column;
        gap: 15px;
    }

    nav {
        justify-content: center;
        gap: 14px;
    }

    .home {
        flex-direction: column-reverse;
        text-align: center;
        padding: 45px 6%;
    }

    .home h1 {
        font-size: 32px;
    }

    .profile-circle {
        width: 160px;
        height: 160px;
        font-size: 45px;
    }

    .buttons {
        justify-content: center;
    }

    .container {
        width: 94%;
    }

    .heading {
        font-size: 30px;
    }

    .card {
        padding: 20px;
        overflow-x: auto;
    }

    table {
        min-width: 500px;
    }
}

/* Print resume */

@media print {
    header, footer, .btn {
        display: none;
    }

    body {
        background: white;
    }

    .card {
        box-shadow: none;
        border: 1px solid #ddd;
    }
}