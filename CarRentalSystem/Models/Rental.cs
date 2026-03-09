using System;

namespace CarRentalSystem.Models
{
    public class Rental
    {
        // ប្រើសម្រាប់សម្គាល់លេខរៀងការជួលក្នុង Database
        public int RentalId { get; set; }

        // Foreign Keys: ភ្ជាប់ទៅកាន់អតិថិជន និង ឡាន
        public int CustomerId { get; set; }
        public int CarId { get; set; }

        // ពេលវេលាជួល
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }

        // តម្លៃសរុប (ប្រើ decimal សម្រាប់លុយកាក់ ដើម្បីភាពត្រឹមត្រូវនៃលេខ)
        public decimal TotalPrice { get; set; }

        // ស្ថានភាពការជួល (ឧទាហរណ៍: "Active", "Completed", "Cancelled")
        public string Status { get; set; }
    }
}