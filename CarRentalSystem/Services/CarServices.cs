using System;
using System.Data;
using System.Data.SqlClient;
using CarRentalSystem.Database;

namespace CarRentalSystem.Services
{
    public class CarServices
    {
        private readonly DBConnection _db = new DBConnection();

        // ១. យកបញ្ជីឡានទាំងអស់ (សម្រាប់បង្ហាញក្នុង DataGridView)
        public DataTable GetAllCars()
        {
            DataTable dt = new DataTable();
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "SELECT * FROM Cars";
                SqlCommand cmd = new SqlCommand(query, conn);
                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(dt);
            }
            return dt;
        }

        // ២. បន្ថែមឡានថ្មី
        public bool AddCar(string brand, string model, decimal price, string status)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "INSERT INTO Cars (Brand, Model, PricePerDay, Status) VALUES (@Brand, @Model, @Price, @Status)";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@Brand", brand);
                cmd.Parameters.AddWithValue("@Model", model);
                cmd.Parameters.AddWithValue("@Price", price);
                cmd.Parameters.AddWithValue("@Status", status);

                conn.Open();
                return cmd.ExecuteNonQuery() > 0;
            }
        }

        // ៣. កែប្រែព័ត៌មានឡាន
        public bool UpdateCar(int carId, string brand, string model, decimal price, string status)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "UPDATE Cars SET Brand=@Brand, Model=@Model, PricePerDay=@Price, Status=@Status WHERE CarId=@CarId";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@CarId", carId);
                cmd.Parameters.AddWithValue("@Brand", brand);
                cmd.Parameters.AddWithValue("@Model", model);
                cmd.Parameters.AddWithValue("@Price", price);
                cmd.Parameters.AddWithValue("@Status", status);

                conn.Open();
                return cmd.ExecuteNonQuery() > 0;
            }
        }

        // ៤. លុបឡានចេញពីបញ្ជី
        public bool DeleteCar(int carId)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                string query = "DELETE FROM Cars WHERE CarId = @CarId";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@CarId", carId);

                conn.Open();
                return cmd.ExecuteNonQuery() > 0;
            }
        }
    }
}