using System;
using System.Data;
using System.Data.SqlClient;
using CarRentalSystem.Database;

namespace CarRentalSystem.Services
{
    public class RentalServices
    {
        private readonly DBConnection _db = new DBConnection();

        // ១. ឆែកមើលថាតើឡានទំនេរដែរឬទេ?
        public bool IsCarAvailable(int carId)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                conn.Open();
                string query = "SELECT Status FROM Cars WHERE CarId = @CarId";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@CarId", carId);

                string status = cmd.ExecuteScalar()?.ToString();
                return status == "Available"; // ត្រឡប់ true បើឡានទំនេរ
            }
        }

        // ២. បញ្ចូលការជួលថ្មី
        public bool CreateRental(int customerId, int carId, DateTime startDate, DateTime endDate, decimal totalPrice)
        {
            using (SqlConnection conn = _db.GetConnection())
            {
                conn.Open();
                // ប្រើ Transaction ដើម្បីធានាថាទិន្នន័យសុវត្ថិភាព
                SqlTransaction transaction = conn.BeginTransaction();

                try
                {
                    // INSERT ការជួលចូលក្នុងតារាង Rentals
                    string insertQuery = @"INSERT INTO Rentals (CustomerId, CarId, StartDate, EndDate, TotalPrice) 
                                           VALUES (@CustomerId, @CarId, @StartDate, @EndDate, @TotalPrice)";
                    SqlCommand cmd = new SqlCommand(insertQuery, conn, transaction);
                    cmd.Parameters.AddWithValue("@CustomerId", customerId);
                    cmd.Parameters.AddWithValue("@CarId", carId);
                    cmd.Parameters.AddWithValue("@StartDate", startDate);
                    cmd.Parameters.AddWithValue("@EndDate", endDate);
                    cmd.Parameters.AddWithValue("@TotalPrice", totalPrice);
                    cmd.ExecuteNonQuery();

                    // UPDATE ស្ថានភាពឡានឱ្យទៅជា "Rented"
                    string updateQuery = "UPDATE Cars SET Status = 'Rented' WHERE CarId = @CarId";
                    SqlCommand cmdUpdate = new SqlCommand(updateQuery, conn, transaction);
                    cmdUpdate.Parameters.AddWithValue("@CarId", carId);
                    cmdUpdate.ExecuteNonQuery();

                    transaction.Commit(); // បញ្ចប់ការងារដោយជោគជ័យ
                    return true;
                }
                catch
                {
                    transaction.Rollback(); // បើមានបញ្ហា សូមត្រឡប់ក្រោយ (មិនឱ្យទិន្នន័យខូច)
                    return false;
                }
            }
        }
    }
}