// Contact form implemented with React (UMD) - mounts into <div id="contacto"> in contacto.html
document.addEventListener('DOMContentLoaded', function () {
  const mount = document.getElementById('contacto');
  if (!mount) return;

  function ContactPage() {
    const [form, setForm] = React.useState({ fullName: '', email: '', phone: '', country: '', message: '' });
    const [status, setStatus] = React.useState(null);

    function handleChange(e) {
      const { name, value } = e.target;
      setForm(prev => ({ ...prev, [name]: value }));
    }

    function validate() {
      if (!form.fullName.trim()) return 'Por favor ingresa tu nombre completo';
      if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return 'Por favor ingresa un correo válido';
      if (!form.phone.trim() || !/^[0-9+\-\s()]{6,20}$/.test(form.phone)) return 'Por favor ingresa un número de celular válido';
      if (!form.country.trim()) return 'Por favor selecciona tu país';
      if (!form.message.trim()) return 'Por favor escribe un mensaje';
      return null;
    }

    function handleSubmit(e) {
      e.preventDefault();
      const err = validate();
      if (err) {
        setStatus({ ok: false, msg: err });
        return;
      }

      // Try sending to backend API first; if it fails, fallback to mailto
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      }).then(r => {
        if (!r.ok) throw new Error('network');
        return r.json();
      }).then(() => {
        setStatus({ ok: true, msg: 'Mensaje enviado. ¡Gracias por contactarnos!' });
        setForm({ fullName: '', email: '', phone: '', country: '', message: '' });
      }).catch(() => {
        // Fallback to mailto if no API
        const subject = encodeURIComponent('Contacto desde sitio - ' + form.fullName);
        const body = encodeURIComponent(
          `Nombre completo: ${form.fullName}\nCorreo: ${form.email}\nTeléfono: ${form.phone}\nPaís: ${form.country}\n\nMensaje:\n${form.message}`
        );
        window.location.href = `mailto:contacto@arabella.example?subject=${subject}&body=${body}`;
      });
    }

    return (
      React.createElement('div', { className: 'contact-form' },
        status && React.createElement('div', { className: `status ${status.ok ? 'ok' : 'err'}` }, status.msg),
        React.createElement('form', { onSubmit: handleSubmit, noValidate: true },
          React.createElement('label', { htmlFor: 'fullName' }, 'Nombre completo'),
          React.createElement('input', { id: 'fullName', name: 'fullName', value: form.fullName, onChange: handleChange, placeholder: 'Ingresa tu nombre completo' }),

          React.createElement('label', { htmlFor: 'email' }, 'Correo'),
          React.createElement('input', { id: 'email', name: 'email', type: 'email', value: form.email, onChange: handleChange, placeholder: 'tu@correo.com' }),

          React.createElement('label', { htmlFor: 'phone' }, 'Número de celular'),
          React.createElement('input', { id: 'phone', name: 'phone', value: form.phone, onChange: handleChange, placeholder: '+51 9XXXXXXXX' }),

          React.createElement('label', { htmlFor: 'country' }, 'País'),
          React.createElement('select', { id: 'country', name: 'country', value: form.country, onChange: handleChange },
            React.createElement('option', { value: '' }, 'Selecciona tu país'),
            React.createElement('option', { value: 'Perú' }, 'Perú'),
            React.createElement('option', { value: 'México' }, 'México'),
            React.createElement('option', { value: 'España' }, 'España'),
            React.createElement('option', { value: 'Argentina' }, 'Argentina'),
            React.createElement('option', { value: 'Estados Unidos' }, 'Estados Unidos'),
            React.createElement('option', { value: 'Otro' }, 'Otro')
          ),

          React.createElement('label', { htmlFor: 'message' }, 'Mensaje'),
          React.createElement('textarea', { id: 'message', name: 'message', value: form.message, onChange: handleChange, placeholder: 'Escribe tu mensaje aquí...' }),

          React.createElement('button', { type: 'submit', className: 'add-btn' }, 'Enviar')
        )
      )
    );
  }

  ReactDOM.render(React.createElement(ContactPage), mount);
});
