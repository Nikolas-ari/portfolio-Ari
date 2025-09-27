const supabaseUrl = "https://lmsxnasvznrqqojoypbd.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxtc3huYXN2em5ycXFvam95cGJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5MDMyNDIsImV4cCI6MjA3NDQ3OTI0Mn0.JM5tOBCvCJ75_10jbGgXWdXTVALtOPx5q9azDX7o6uc"
const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey)

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm")

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const message = document.getElementById("message").value

    const { data, error } = await supabaseClient
      .from("messages")
      .insert([{ name, email, message }])

    if (error) {
      console.error(error)
      alert("Error: " + error.message)
    } else {
      alert("Pesan berhasil dikirim 🚀")
      form.reset()
    }
  })
})
