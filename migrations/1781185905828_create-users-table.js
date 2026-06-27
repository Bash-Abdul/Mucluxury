export const up = (pgm) => {
    pgm.createTable("users", {
      id: {
        type: "uuid",
        primaryKey: true,
        default: pgm.func("gen_random_uuid()"),
      },
  
      email: {
        type: "varchar(255)",
        notNull: true,
        unique: true,
      },
  
      password_hash: {
        type: "text",
        notNull: true,
      },
  
      role: {
        type: "varchar(20)",
        notNull: true,
        default: "customer",
      },
  
      created_at: {
        type: "timestamp",
        notNull: true,
        default: pgm.func("current_timestamp"),
      },
  
      updated_at: {
        type: "timestamp",
        notNull: true,
        default: pgm.func("current_timestamp"),
      },
    });
  };
  
  export const down = (pgm) => {
    pgm.dropTable("users");
  };