namespace CarRentalSystem.Forms
{
    public partial class frmMainDashboard : Form
    {
        public frmMainDashboard()
        {
            InitializeComponent();
        }

        // --- មុខងារមេសម្រាប់ប្តូរ Form (LoadForm) ---
        private void LoadForm(Form childForm)
        {
            if (panelMain.Controls.Count > 0)
                panelMain.Controls.RemoveAt(0);

            childForm.TopLevel = false;
            childForm.FormBorderStyle = FormBorderStyle.None;
            childForm.Dock = DockStyle.Fill;
            panelMain.Controls.Add(childForm);
            panelMain.Tag = childForm;
            childForm.BringToFront();
            childForm.Show();
        }

        // --- Event Handlers (ចុចលើប៊ូតុង) ---

        private void button1_Click(object sender, EventArgs e) // Dashboard
        {
            // បើក Form Dashboard (ប្រសិនបើអ្នកមាន Form នេះ)
            // LoadForm(new frmDashboardContent());
        }

        private void btnRentals_Click(object sender, EventArgs e)
        {
            // សំខាន់៖ ត្រូវប្រាកដថាអ្នកបានបង្កើត Class/Form ឈ្មោះ frmRentals រួចហើយ
            LoadForm(new frmRentals());
        }

        private void btnCars_Click(object sender, EventArgs e)
        {
            LoadForm(new frmVehicles());
        }

        private void btnCustomers_Click(object sender, EventArgs e)
        {
            LoadForm(new frmCustomers());
        }

        private void btnReports_Click(object sender, EventArgs e)
        {
            LoadForm(new frmReports());
        }

        private void btnsetting_Click(object sender, EventArgs e)
        {
            LoadForm(new frmSettings());
        }

        private void btnlogout_Click(object sender, EventArgs e)
        {
            // ១. សួរបញ្ជាក់សិន
            DialogResult result = MessageBox.Show("តើអ្នកពិតជាចង់ចាកចេញ (Logout) មែនទេ?", "បញ្ជាក់ការចាកចេញ", MessageBoxButtons.YesNo, MessageBoxIcon.Question);

            if (result == DialogResult.Yes)
            {
                // ២. លាក់ Dashboard
                this.Hide();

                // ៣. បង្កើត Form Login ថ្មី
                frmLogin loginForm = new frmLogin();

                // ៤. បង្ហាញ Form Login
                loginForm.ShowDialog();

                // ៥. បិទ Dashboard ទាំងស្រុងក្រោយពេល Login បិទ
                this.Close();
            }
        }

        private void btnclosewindow_Click(object sender, EventArgs e)
        {
            Application.Exit();
        }
    }
}