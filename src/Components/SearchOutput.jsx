import "./SearchOutput.css";

export function SearchOutput({ ipData }) {
  return (
    <section className="search-output-section">

        <div className="outer">

            <div className="ip-address-info">

                {/* IP ADDREESS  */}
                    <div className="ip-address-div">
                        <p className="ip-address-head">
                            IP ADDRESS
                        </p>
                        <p className="ip-address-fig">
                            {ipData.ip}
                        </p>
                    </div>

                {/* LOCATION */}
                    <div className="location-div">
                        <p className="location-head">
                            LOCATION
                        </p>

                        <p className="location-fig">
                            {ipData.location.city}, {ipData.location.region} {ipData.location.postalCode}
                        </p>
                    </div>

                {/* TIME ZONE */}
                <div className="time-zone-div">
                    <p className="time-zone-head">
                        TIMEZONE
                    </p>

                    <p className="time-zone-fig">
                        UTC {ipData.location.timezone}
                    </p>
                </div>

                {/* ISP */}
                <div className="isp-div">
                    <p className="isp-head">
                        ISP
                    </p>

                    <p className="isp-fig">
                        {ipData.isp}
                    </p>
                </div>

            </div>

        </div>
    </section>
  );
}
