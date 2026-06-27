export const up = (pgm) => {
    pgm.createTable("refresh_token", {
      id: {
        type: "uuid",
        primaryKey: true,
        default: pgm.func("gen_random_uuid()"),
      },
  
      user_id: {
        type: "uuid",
        notNull: true,
        references: "users",
        onDelete: "CASCADE"
      },
  
      token_hash: {
        type: "text",
        notNull: true,
      },
  
      expires_at: {
        type: "timestamp",
        notNull: true,
      },

      revoked_at: {
        type: "timestamp",
        notNull: false,
      },
  
      created_at: {
        type: "timestamp",
        notNull: true,
        default: pgm.func("current_timestamp"),
      },
    });
  };
  
  export const down = (pgm) => {
    pgm.dropTable("refresh_token");
  };