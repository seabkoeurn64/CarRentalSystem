using System.Data.SqlClient;
using CarRentalSystem.Database; // ហៅប្រើ DBConnection របស់អ្នក

namespace CarRentalSystem.Services
{
    public class UserServices
    {
        // មុខងារសម្រាប់ឆែក Login
        public bool AuthenticateUser(string email, string password)
        {
            DBConnection db = new DBConnection();
            using (SqlConnection conn = db.GetConnection())
            {
                conn.Open();
                string query = "SELECT COUNT(*) FROM Users WHERE Email = @Email AND Password = @Password";

                using (SqlCommand cmd = new SqlCommand(query, conn))
                {
                    cmd.Parameters.AddWithValue("@Email", email);
                    cmd.Parameters.AddWithValue("@Password", password);

                    int count = Convert.ToInt32(cmd.ExecuteScalar());
                    return count > 0; // បើមាន user ត្រឡប់ true បើអត់ ត្រឡប់ false
                }
            }
        }
        //មុខងារសម្រាប់ចុះឈ្មោះ User ថ្មី(បន្ថែមចូលក្នុង UserServices.cs)
             public bool RegisterUser(string email, string password)
        {
            DBConnection db = new DBConnection();
            using (SqlConnection conn = db.GetConnection())
            {
                string query = "INSERT INTO Users (Email, Password) VALUES (@Email, @Password)";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@Email", email);
                cmd.Parameters.AddWithValue("@Password", password);

                conn.Open();
                return cmd.ExecuteNonQuery() > 0;
            }
        }
    }
}