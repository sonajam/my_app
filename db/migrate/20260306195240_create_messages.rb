class CreateMessages < ActiveRecord::Migration[8.1]
  def change
    create_table :messages do |t|
      t.references :user, null: false, foreign_key: true
      # Short, random, URL-friendly identifier used instead of exposing the DB id in URLS
      t.string :slug, null: false
      t.text :encrypted_content, null: false
      # PostgreSQL-specific column type for storing JSON data
      t.jsonb :encryption_metadata
      t.datetime :viewed_at
      t.datetime :expires_at, null: false

      t.timestamps
    end

    add_index :messages, :slug, unique: true
    add_index :messages, :expires_at
  end
end
