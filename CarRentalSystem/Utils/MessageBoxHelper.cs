using System.Windows.Forms;

namespace CarRentalSystem.Utils
{
    // យើងដាក់ជា public static ដើម្បីឱ្យយើងអាចហៅប្រើបានគ្រប់ទីកន្លែងដោយមិនបាច់បង្កើត Object
    public static class MessageBoxHelper
    {
        private const string AppTitle = "Car Rental System";

        // សម្រាប់បង្ហាញព័ត៌មានទូទៅ ឬជោគជ័យ
        public static void ShowInfo(string message)
        {
            MessageBox.Show(message, AppTitle, MessageBoxButtons.OK, MessageBoxIcon.Information);
        }

        // សម្រាប់បង្ហាញកំហុស (Error)
        public static void ShowError(string message)
        {
            MessageBox.Show(message, AppTitle, MessageBoxButtons.OK, MessageBoxIcon.Error);
        }

        // សម្រាប់បង្ហាញការព្រមាន (Warning)
        public static void ShowWarning(string message)
        {
            MessageBox.Show(message, AppTitle, MessageBoxButtons.OK, MessageBoxIcon.Warning);
        }

        // សម្រាប់សួរបញ្ជាក់ (Confirmation)
        public static bool ShowConfirm(string message)
        {
            DialogResult result = MessageBox.Show(message, AppTitle, MessageBoxButtons.YesNo, MessageBoxIcon.Question);
            return result == DialogResult.Yes; // ត្រឡប់ true បើចុច Yes
        }
    }
}