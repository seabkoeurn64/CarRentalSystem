using System;
using System.Data;
using System.Data.SqlClient;
using CarRentalSystem.Database;

namespace CarRentalSystem.Services
{
    public class CustomerServices
    {
        private readonly DBConnection _db = new DBConnection();

        // ១. មុខងារសម្រាប់បន្ថែមអតិថិជនថ្មី
        public bool AddCustomer(string name, string phone, string license)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "INSERT INTO Customers (FullName, Phone, LicenseNumber) VALUES (@Name, @Phone, @License)";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@Name", name);
                cmd.Parameters.AddWithValue("@Phone", phone);
                cmd.Parameters.AddWithValue("@License", license);

                conn.Open();
                int result = cmd.ExecuteNonQuery();
                return result > 0; // ត្រឡប់ true បើជោគជ័យ
            }
        }

        // ២. មុខងារសម្រាប់ទាញយកបញ្ជីអតិថិជនទាំងអស់ (សម្រាប់បង្ហាញក្នុងតារាង)
        public DataTable GetCustomers()
        {
            DataTable dt = new DataTable();
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "SELECT * FROM Customers";
                SqlCommand cmd = new SqlCommand(query, conn);
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(dt);
            }
            return dt;
        }

        // ៣. មុខងារសម្រាប់លុបអតិថិជន
        public bool DeleteCustomer(int customerId)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "DELETE FROM Customers WHERE CustomerId = @Id";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@Id", customerId);

                conn.Open();
                int result = cmd.ExecuteNonQuery();
                return result > 0;
            }
        }
    }
}