using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
// បន្ថែម Namespace នេះដើម្បីអាចប្រើ SqlConnection បាន
using System.Data.SqlClient;

namespace CarRentalSystem.Database
{
    public class DBConnection
    {
        // កំណត់ Connection String។ 
        // ឧទាហរណ៍: "Data Source=YOUR_SERVER_NAME;Initial Catalog=CarRentalDB;Integrated Security=True"
        // សូមប្តូរ YOUR_SERVER_NAME ទៅតាមឈ្មោះ Server របស់អ្នក
        // ប្តូរពី .\SQLEXPRESS មកជាឈ្មោះពេញ
        private readonly string connectionString = @"Data Source=DESKTOP-4FKKDUO\SQLEXPRESS;Initial Catalog=CarRentalDB;Integrated Security=True";
        // បង្កើត Function សម្រាប់ហៅយក Connection
        public SqlConnection GetConnection()
        {
            return new SqlConnection(connectionString);
        }
    }
}