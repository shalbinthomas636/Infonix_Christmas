-- Winter Whispers: optional. The API creates this table automatically.
-- You can also run it in phpMyAdmin: select your database > SQL > paste > Go.
CREATE TABLE IF NOT EXISTS ww_docs (
    collection VARCHAR(40)  NOT NULL,
    id         VARCHAR(120) NOT NULL,
    data       LONGTEXT     NOT NULL,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (collection, id),
    KEY ww_collection_idx (collection)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
