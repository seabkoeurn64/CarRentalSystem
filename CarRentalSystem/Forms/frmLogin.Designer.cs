namespace CarRentalSystem.Forms
{
    partial class frmLogin
    {
        /// <summary>
        /// Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        /// Required method for Designer support - do not modify
        /// the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            btnlogin = new Button();
            label4 = new Label();
            btnback = new Button();
            txtpw = new TextBox();
            txtemail = new TextBox();
            btnCreate = new Button();
            label3 = new Label();
            label2 = new Label();
            label1 = new Label();
            btnpw = new Button();
            SuspendLayout();
            // 
            // btnlogin
            // 
            btnlogin.FlatAppearance.BorderSize = 0;
            btnlogin.FlatStyle = FlatStyle.Flat;
            btnlogin.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            btnlogin.Location = new Point(570, 441);
            btnlogin.Name = "btnlogin";
            btnlogin.Size = new Size(264, 47);
            btnlogin.TabIndex = 31;
            btnlogin.Text = "មានគណនីរួចហើយ?";
            btnlogin.UseVisualStyleBackColor = true;
            // 
            // label4
            // 
            label4.AutoSize = true;
            label4.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label4.ForeColor = Color.FromArgb(51, 51, 51);
            label4.Location = new Point(452, 155);
            label4.Name = "label4";
            label4.Size = new Size(289, 33);
            label4.TabIndex = 30;
            label4.Text = "សូមបង្កើតគណនីរបស់អ្នកដើម្បីបន្ត";
            // 
            // btnback
            // 
            btnback.FlatAppearance.BorderSize = 0;
            btnback.FlatStyle = FlatStyle.Flat;
            btnback.Font = new Font("Kantumruy", 10.8F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnback.Location = new Point(65, 50);
            btnback.Name = "btnback";
            btnback.Size = new Size(165, 47);
            btnback.TabIndex = 29;
            btnback.Text = "< ត្រឡប់ក្រោយ";
            btnback.UseVisualStyleBackColor = true;
            // 
            // txtpw
            // 
            txtpw.Location = new Point(436, 364);
            txtpw.Name = "txtpw";
            txtpw.Size = new Size(305, 27);
            txtpw.TabIndex = 28;
            // 
            // txtemail
            // 
            txtemail.Location = new Point(436, 271);
            txtemail.Name = "txtemail";
            txtemail.Size = new Size(305, 27);
            txtemail.TabIndex = 27;
            // 
            // btnCreate
            // 
            btnCreate.FlatAppearance.BorderSize = 0;
            btnCreate.FlatStyle = FlatStyle.Flat;
            btnCreate.Font = new Font("Kantumruy", 12F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnCreate.Location = new Point(399, 441);
            btnCreate.Name = "btnCreate";
            btnCreate.Size = new Size(165, 47);
            btnCreate.TabIndex = 26;
            btnCreate.Text = "បង្កើតគណនី";
            btnCreate.UseVisualStyleBackColor = true;
            // 
            // label3
            // 
            label3.AutoSize = true;
            label3.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label3.ForeColor = Color.FromArgb(51, 51, 51);
            label3.Location = new Point(436, 324);
            label3.Name = "label3";
            label3.Size = new Size(112, 33);
            label3.TabIndex = 25;
            label3.Text = "ពាក្យសម្ងាត់";
            // 
            // label2
            // 
            label2.AutoSize = true;
            label2.Font = new Font("Kantumruy", 10.8F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label2.ForeColor = Color.FromArgb(51, 51, 51);
            label2.Location = new Point(436, 224);
            label2.Name = "label2";
            label2.Size = new Size(70, 33);
            label2.TabIndex = 24;
            label2.Text = "អ៊ីម៉ែល";
            // 
            // label1
            // 
            label1.AutoSize = true;
            label1.Font = new Font("Kantumruy", 16.2F, FontStyle.Bold, GraphicsUnit.Point, 0);
            label1.Location = new Point(535, 50);
            label1.Name = "label1";
            label1.Size = new Size(157, 50);
            label1.TabIndex = 23;
            label1.Text = "ចូលគណនី";
            // 
            // btnpw
            // 
            btnpw.FlatAppearance.BorderSize = 0;
            btnpw.FlatStyle = FlatStyle.Flat;
            btnpw.Font = new Font("Kantumruy", 7.8F, FontStyle.Regular, GraphicsUnit.Point, 0);
            btnpw.Location = new Point(679, 324);
            btnpw.Name = "btnpw";
            btnpw.Size = new Size(87, 36);
            btnpw.TabIndex = 32;
            btnpw.Text = "ភ្លេច ?";
            btnpw.UseVisualStyleBackColor = true;
            // 
            // frmLogin
            // 
            AutoScaleDimensions = new SizeF(8F, 20F);
            AutoScaleMode = AutoScaleMode.Font;
            ClientSize = new Size(1282, 688);
            Controls.Add(btnpw);
            Controls.Add(btnlogin);
            Controls.Add(label4);
            Controls.Add(btnback);
            Controls.Add(txtpw);
            Controls.Add(txtemail);
            Controls.Add(btnCreate);
            Controls.Add(label3);
            Controls.Add(label2);
            Controls.Add(label1);
            FormBorderStyle = FormBorderStyle.None;
            MinimizeBox = false;
            Name = "frmLogin";
            Text = "frmLogin";
            Load += frmLogin_Load;
            ResumeLayout(false);
            PerformLayout();
        }

        #endregion

        private Button btnlogin;
        private Label label4;
        private Button btnback;
        private TextBox txtpw;
        private TextBox txtemail;
        private Button btnCreate;
        private Label label3;
        private Label label2;
        private Label label1;
        private Button btnpw;
    }
}