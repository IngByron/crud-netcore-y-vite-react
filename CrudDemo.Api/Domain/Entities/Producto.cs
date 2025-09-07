namespace CrudDemo.Api.Domain.Entities
{
    public class Producto
    {
        public int Id { get; set; }           // PK
        public string Nombre { get; set; } = string.Empty;
        public decimal Precio { get; set; }
        public int Stock { get; set; }
    }
}
