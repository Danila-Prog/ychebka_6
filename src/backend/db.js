import mysql2 from 'mysql2'

export const db = mysql2.createConnection({
    database: "ISPr25-21_KorotinDV_ychebka_6",
    host: "cfif31.ru",
    port: 3306,
    user: "ISPr25-21_KorotinDV",
    password: "ISPr25-21_KorotinDV"
})