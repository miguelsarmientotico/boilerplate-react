export const createUserAdapter = (user: any) => ({
  name: user.data.nombre,
  description: user.data.descripcion,
});
