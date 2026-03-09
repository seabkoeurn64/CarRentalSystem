using System.Text.RegularExpressions;

namespace CarRentalSystem.Utils
{
    // ដាក់ជា public static ដើម្បីហៅប្រើបានគ្រប់ទីកន្លែង
    public static class InputValidator
    {
        // ១. ឆែកមើលថាតើវាជាប្រអប់ទទេឬអត់ (សម្រាប់គ្រប់ TextBox)
        public static bool IsEmpty(string text)
        {
            return string.IsNullOrWhiteSpace(text);
        }

        // ២. ឆែកមើលទម្រង់ Email (ឧ. test@example.com)
        public static bool IsValidEmail(string email)
        {
            if (string.IsNullOrWhiteSpace(email)) return false;

            // ប្រើ Regular Expression ដើម្បីឆែកទម្រង់ Email
            string pattern = @"^[^@\s]+@[^@\s]+\.[^@\s]+$";
            return Regex.IsMatch(email, pattern);
        }

        // ៣. ឆែកមើលលេខទូរស័ព្ទ (ឧទាហរណ៍៖ ត្រូវតែជាលេខ និងមានប្រវែង ៨-១០ ខ្ទង់)
        public static bool IsValidPhoneNumber(string phone)
        {
            return Regex.IsMatch(phone, @"^[0-9]{8,10}$");
        }
    }
}