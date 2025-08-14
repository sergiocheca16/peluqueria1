export default function Lobby() {
    return (
        <div className="lobby">
            <h1>BARBERÍA CHECA</h1>
            <div className="botones">
                <a href="#reserva-cita">
                    <button className="botones-lobby"><i class="fa-solid fa-calendar-days"></i> Pide tu cita aquí</button>
                </a>
                <a href="https://www.google.com/maps/place/Makiapelo+Barber%C3%ADa/@40.3700537,-3.6922255,16z/data=!3m1!4b1!4m6!3m5!1s0xd4227004f13c3d9:0x22dece551b786e7e!8m2!3d40.3700537!4d-3.6922255!16s%2Fg%2F11vssp_8yt?entry=ttu&g_ep=EgoyMDI1MDgwNi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                    <button className="botones-lobby"><i class="fa-solid fa-location-dot"></i> Ubicación</button>
                </a>
            </div>
        </div>
    );
};
