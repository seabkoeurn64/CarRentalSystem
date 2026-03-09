using System;

namespace CarRentalSystem.Models
{
    public class Car
    {
        // លេខសម្គាល់ឡានក្នុង Database
        public int CarId { get; set; }

        // ម៉ាកឡាន (ឧ. Toyota, Ford)
        public string Brand { get; set; }

        // ម៉ូដែលឡាន (ឧ. Camry, Ranger)
        public string Model { get; set; }

        // តម្លៃជួលក្នុងមួយថ្ងៃ (ប្រើ decimal សម្រាប់លុយកាក់)
        public decimal PricePerDay { get; set; }

        // ស្ថានភាពឡាន (ឧ. "Available", "Rented", "Maintenance")
        public string Status { get; set; }
    }
}