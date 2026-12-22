import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ConciergePage from '@/app/concierge/page';
import { renderWithAtelier } from '@/tests/utils/render';

async function fillForm(
  user: ReturnType<typeof userEvent.setup>,
  overrides: Partial<{ name: string; email: string; message: string }> = {}
) {
  const values = {
    name: 'A. Vance',
    email: 'privado@dominio.com',
    message: 'Me gustaría recibir orientación privada.',
    ...overrides,
  };
  if (values.name) await user.type(screen.getByLabelText('Nombre'), values.name);
  if (values.email) await user.type(screen.getByLabelText('Correo electrónico'), values.email);
  if (values.message) await user.type(screen.getByLabelText('Mensaje'), values.message);
}

describe('ConciergePage', () => {
  it('muestra la introducción y las garantías del servicio', () => {
    renderWithAtelier(<ConciergePage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Consultas discretas' })).toBeInTheDocument();
    expect(screen.getByText('Respuesta cifrada en 24 horas')).toBeInTheDocument();
    expect(screen.getByText('Consultas virtuales privadas')).toBeInTheDocument();
    expect(screen.getByText('Soporte de facturación neutra')).toBeInTheDocument();
    expect(screen.getByText('Correspondencia directa')).toBeInTheDocument();
  });

  it('valida nombre, correo, mensaje y consentimiento', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<ConciergePage />);

    const submit = screen.getByRole('button', { name: 'Enviar consulta privada' });

    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Introduce tu nombre o seudónimo preferido.'
    );

    await user.type(screen.getByLabelText('Nombre'), 'A. Vance');
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Introduce una dirección de correo válida para la respuesta cifrada.'
    );

    await user.type(screen.getByLabelText('Correo electrónico'), 'correo-invalido');
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Introduce una dirección de correo válida para la respuesta cifrada.'
    );

    await user.clear(screen.getByLabelText('Correo electrónico'));
    await user.type(screen.getByLabelText('Correo electrónico'), 'privado@dominio.com');
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Comparte tu consulta o la franja horaria de consulta preferida.'
    );

    await user.type(screen.getByLabelText('Mensaje'), 'Consulta privada');
    await user.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Confirma los términos de comunicación discreta para continuar.'
    );

    await user.click(screen.getByLabelText(/Acepto la Política de Privacidad/i));
    await user.click(submit);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Consulta recibida' })).toBeInTheDocument();
  });

  it('confirma el envío, muestra el correo y permite enviar otra consulta', async () => {
    const user = userEvent.setup();
    renderWithAtelier(<ConciergePage />);

    await fillForm(user);
    await user.click(screen.getByLabelText(/Acepto la Política de Privacidad/i));
    await user.click(screen.getByRole('button', { name: 'Enviar consulta privada' }));

    expect(screen.getByText(/Gracias, A. Vance/i)).toBeInTheDocument();
    expect(screen.getByText('privado@dominio.com')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Enviar otra consulta' }));
    expect(screen.getByRole('button', { name: 'Enviar consulta privada' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre')).toHaveValue('');
    expect(screen.getByLabelText('Correo electrónico')).toHaveValue('');
    expect(screen.getByLabelText('Mensaje')).toHaveValue('');
    expect(screen.getByLabelText(/Acepto la Política de Privacidad/i)).not.toBeChecked();
  });
});
