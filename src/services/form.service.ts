export interface SubmitFormPayload {
  name: string;
  email?: string;
  phone?: string;
  message?: string;
}

export async function submitForm(
  payload: SubmitFormPayload
) {
  console.log(payload);

  return new Promise((resolve) => {
    setTimeout(resolve, 1200);
  });
}